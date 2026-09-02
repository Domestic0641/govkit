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
  `.openspec-kit/docs/getting-started.md`, and
  `.openspec-kit/docs/toolkit-setup.md`.
- The design reuses Item 1's accepted non-secret GitHub host/account,
  containment, failure, and redaction behavior with acquisition-only read
  authority. It does not transfer publication credentials or add write access.
- Mutable remote execution, full-history acquisition as the supported path,
  package registries, public distribution, unattended target mutation,
  damaged-installation repair, and automatic publication remain out of scope.
- This plan is roadmap-driven by Authenticated private-release lifecycle Item
  2. The owner confirmed the minimal Git-acquisition baseline and the
  Initiate-to-Plan-Review sequence in conversation on 2026-09-02. Planning
  grants no implementation, authentication, download, installation,
  publication, push, deployment, acceptance, or completion authority.

## Evidence and Acceptance Plan

- **Automated Evidence:** First prove that an explicitly bounded authenticated
  Git fetch can reproduce the complete accepted incoming and predecessor
  identity graph offline without unrelated history. Then exercise immutable
  selection, callback containment, secret redaction, target binding, every
  supported and refused target class, incoming-installer failure, interruption,
  and safe or uncertain cleanup in disposable repositories. Use native or
  faithfully labeled platform evidence for Linux, macOS, and Windows entry
  points, and rerun affected release, installation, upgrade, distribution,
  documentation, and runtime suites.
- **Human Acceptance:** Begin where real users begin: outside a Kit checkout for
  absent and clean-existing installation, and inside a recognized repository
  for upgrade and `already-current`. Confirm that the actor can understand the
  non-secret account, frozen release, exact target, requested effect, result,
  and actionable failures without maintaining source or interpreting internal
  protocol data.
- Fixture evidence proves modeled behavior, not production private access,
  credential scope, or every native platform. Any real authentication change,
  private download, non-disposable installation, publication, push, or
  deployment remains a separately authorized observation. A failed or
  inconclusive minimal-acquisition feasibility result leaves the confirmed
  outcome unfinished and returns the plan for reconciliation.
