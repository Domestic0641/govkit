## Why

Supported setup currently requires users to obtain and retain a complete clean
Governance Kit checkout before installing or upgrading. The authenticated
private-release lifecycle now has a reviewed GitHub CLI identity boundary, so
the next usable result is a smaller source-free journey that preserves the
installer's existing trust and approval contracts.

## What Changes

- Add one authenticated acquisition path that freezes the highest supported
  stable private tag, obtains only the Git objects needed for the incoming
  release and its supported predecessors in owned temporary storage, and
  verifies the existing release identities before executing incoming code.
- Add an external bootstrap entry point for absent targets and existing clean
  projects, plus a small installed-repository entry point that binds upgrades
  to its own exact Git root. Both converge on the same acquisition path and
  invoke only the verified incoming release's installer.
- Preserve the incoming installer's ownership of target classification,
  disclosure, approval, mutation, validation, checkpointing, and failure
  reporting, including `already-current` and unsupported-state results.
- Replace the persistent full-checkout prerequisite in the supported Linux,
  macOS, and Windows setup guidance and prove the complete user journeys from
  their real entry points.
- Reorganize the source-repository README as the concise front door for what
  the Kit is, how to understand it, prerequisite and installation-option
  summaries, and links to the canonical detailed guides. Reorganize the
  installed Kit README around the repository-bound upgrade path and installed
  owner workflow. Keep the complete byte-binding bootstrap ceremony in Getting
  Started rather than presenting it as a deceptively short command.
- Treat a new release artifact or publication channel as a rejected default.
  Introduce the minimum private release artifact only if an early focused
  feasibility check proves that minimal authenticated Git acquisition cannot
  preserve the accepted tag, commit, tree, payload, compatibility, and
  predecessor-evidence contracts; that result requires plan reconciliation
  before implementation proceeds.

## Capabilities

### New Capabilities

- `private-release-acquisition`: Resolve, freeze, acquire, verify, and safely
  dispose of the minimum private stable-release material needed by setup.

### Modified Capabilities

- `toolkit-installation`: Replace retained-source setup with an external
  source-free bootstrap while preserving target and mutation safeguards.
- `toolkit-upgrade`: Add a repository-bound installed launcher and allow
  verified minimally acquired predecessor evidence to support upgrade and
  `already-current` classification.
- `release-readiness`: Prove and document the source-free private setup entry
  points as part of a supported release without granting publication effects.

## Impact

- Expected implementation surfaces include the root `osgk` coordinator and
  its helpers, the distributable installed launcher, release/source
  qualification, temporary-storage cleanup, focused setup and release tests,
  `.openspec-kit/docs/getting-started.md`, and root
  `docs/toolkit-setup.md`.
- The design reuses Item 1's accepted non-secret GitHub host/account,
  containment, failure, and redaction behavior. Acquisition exposes only
  allowlisted read operations and treats no broader account permission as
  publication approval. It does not transfer publication credentials or expose
  a write operation.
- Mutable remote execution, full-history acquisition as the supported path,
  package registries, public distribution, unattended target mutation,
  damaged-installation repair, and automatic publication remain out of scope.
- A genuinely one-command installer remains out of scope because it requires a
  separately trusted package, GitHub CLI extension, or equivalent distribution
  mechanism. Documentation must not imply that formatting or partial command
  compression removes the initial launcher-verification boundary.
- This plan is roadmap-driven by Authenticated private-release lifecycle Item
  2. The owner confirmed the minimal Git-acquisition baseline and the
  Initiate-to-Plan-Review sequence in conversation on 2026-09-02. Planning
  grants no implementation, authentication, download, installation,
  publication, push, deployment, acceptance, or completion authority.

## Evidence and Acceptance Plan

- **Automated Evidence 1: bounded Git acquisition preserves release truth.**
  Before public command changes, a disposable canonical-shaped repository with
  supported predecessor tags and unrelated history must produce an exact,
  non-shallow, non-promisor, offline-verifiable object/ref closure without
  fetching unrelated history. Contradiction or inconclusive evidence stops for
  plan reconciliation.
- **Automated Evidence 2: acquisition is contained and secret-safe.** Focused
  tests must show frozen stable selection, allowlisted read-only operations,
  hostile Git callback refusal, target drift refusal, credential and private-URL
  redaction, no available write operation, identity-bound safe or retained
  cleanup, and exact Git-blob preservation for helper content containing byte
  sequences that JSON-aware output handling could transform.
- **Automated Evidence 3: public handoffs remain incoming-owned.** Retain one
  complete external install journey and one installed-repository upgrade
  journey followed by `already-current`. Reuse the existing incoming-installer
  family for unchanged classification, cancellation, interruption,
  post-write-failure, checkpoint, and recovery behavior; add wrapper-level
  cases only when the acquisition or launcher boundary changes that behavior.
- **Automated Evidence 4: supported platforms and existing contracts remain
  compatible.** Platform-native or honestly labeled emulated checks cover the
  distinct Linux, macOS, and Windows adapter risks. Run focused and affected-
  surface checks by default. Run broader integration or release qualification
  only when a named shared component, integration boundary, platform contract,
  release contract, or test-infrastructure assumption changed; reuse earlier
  broad evidence while its code basis and assumptions remain unchanged. A
  release publication runs a focused release-critical profile against the
  clean detached candidate before the irreversible push: OpenSpec and accepted-
  specification checks, runtime-dependency verification, the fast tier, and
  release-delta integrity. It does not automatically schedule the four-file
  integration tier; those families run during affected delivery or a
  deliberate integration qualification under their retained triggers. Its
  post-push fresh clone
  proves only the distinct canonical boundary: exact annotated tag object,
  commit, tree, completeness, and clean checkout. It does not rerun behavioral
  checks against bytes already bound to that qualified tree.
- **Human Acceptance 1: external bootstrap removes checkout burden.** After
  Automated Evidence 1–4 pass and any necessary private-download observation
  is separately authorized, a user starting outside a Kit checkout must
  understand the account, immutable release, exact target, requested effect,
  result, and failure path for absent and clean-existing installation.
- **Human Acceptance 2: installed upgrade is repository-bound.** At the same
  timing, a user starting inside a recognized repository must complete upgrade
  and `already-current` without choosing another target or trusting old
  installed mutation logic.
- **Human Acceptance 3: refusal and cleanup remain actionable.** Before final
  acceptance, representative authentication/integrity refusal,
  incoming-installer failure, and cleanup uncertainty must leave the user able
  to act without secrets or internal protocol knowledge.
- Fixture evidence proves modeled behavior, not production private access,
  credential scope, or every native platform. Any real authentication change,
  private download, non-disposable installation, publication, push, or
  deployment remains a separately authorized observation. A failed or
  inconclusive minimal-acquisition feasibility result leaves the confirmed
  outcome unfinished and returns the plan for reconciliation.
