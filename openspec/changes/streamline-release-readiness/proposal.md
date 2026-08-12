## Why

Preparing a release currently asks a maintainer or agent to paste a long list
of commands that reruns tests and hides where time is spent. The full release
check is disproportionately slow because focused suites are repeated by the
full suite and interactive fixtures use fixed sleeps.

## What Changes

- Add one project-owned root command, `./osgk-release <explicit-tag>`, as the
  executable entry point for release preparation and later approved
  publication/verification.
- Run each required validation and test once, replace fixed-delay interaction
  fixtures with event-driven synchronization, and report concise phase timing.
- Preserve full diagnostics on failure while keeping successful output brief.
- Have the command prepare and verify an unpublished local annotated candidate,
  stop at independent review and exact owner publication authority, and resume
  the same workflow for the non-force tag-only push and fresh canonical-clone
  verification.
- Replace pasted command sequences in `docs/release-readiness.md` with the
  single command and its gates.
- Preserve immutable published tags: `v0.3.0` is not changed; this work targets
  a later explicit release tag.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `release-readiness`: Require a single project-owned release command that
  performs nonduplicative timed checks, candidate preparation, gated exact
  publication, and canonical verification without weakening existing release
  evidence or authority boundaries.

## Impact

- New project-owned root `osgk-release` command and supporting source code or
  tests outside the distributable payload.
- `docs/release-readiness.md` becomes concise command guidance rather than a
  pasteable shell transcript.
- Release, bootstrap, documentation, and timing-focused tests change; fixed
  PTY sleeps are removed where event-driven interaction can observe readiness.
- No package, registry, GitHub Release, stable branch, automatic version
  discovery, force push, deployment, or mutation of published `v0.3.0`.

## Governance and confirmation

- **Owner direction:** The owner reported unusual release-preparation latency,
  rejected manual command pasting, accepted the proposed
  `./osgk-release <explicit-tag>` design, and invoked Change Initiate.
- **Mode and relationship:** standalone change-driven correction; no active
  roadmap applies and the concurrent improvement-organization change is
  independent.
- **Preserved meaning:** exact commit/tree trust, complete history and
  predecessor evidence, local candidate proof, independent review, separate
  exact publication authority, non-force tag-only push, fresh canonical-clone
  proof, final Human Acceptance, and immutable published tags.
- **Authorized sequence:** create and review this plan only. Implementation,
  candidate creation, publication, acceptance, completion, and deployment are
  not authorized by initiation.
