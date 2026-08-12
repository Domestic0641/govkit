## Why

Preparing a release currently asks a maintainer or agent to paste a long list
of commands that reruns tests and hides where time is spent. The full release
check is disproportionately slow because focused suites are repeated by the
full suite and interactive fixtures use fixed sleeps.

## What Changes

- Add one project-owned root command, `./osgk-release`, as the
  executable entry point for release preparation and later approved
  publication/verification. It discovers the latest canonical semantic-version
  tag, proposes the next minor version by default, and supports explicit
  `--patch`, `--minor`, or `--major` bump selection.
- Separate a fast default repository suite from heavyweight integration and
  release qualification, run each selected validation and test once, replace
  fixed-delay interaction fixtures with event-driven synchronization, and
  report concise phase timing.
- Preserve full diagnostics on failure while keeping successful output brief.
- Have the default command qualify and report a candidate without creating a
  tag, stop at independent review and exact owner publication authority, and
  require explicit `--publish` mode to create the annotated tag, confirm the
  non-force tag-only push, and perform fresh canonical-clone verification.
- Replace pasted command sequences in `docs/release-readiness.md` with the
  single command and its gates.
- Preserve immutable published tags: `v0.3.0` is not changed; this work targets
  a later automatically calculated and visibly confirmed release tag.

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
- No package, registry, GitHub Release, stable branch, changelog inference,
  force push, deployment, or mutation of published `v0.3.0`.

## Evidence and Acceptance Plan

### Automated Evidence 1: Unique checks remove measured friction

- **Check:** Compare before/after phase timings and exact test-file inventory.
- **Expected result:** The default suite completes within 30 seconds on the
  reference environment; heavyweight integration runs only in its explicit
  tier; release qualification retains mapped complete risk coverage exactly
  once; fixed sleeps disappear.
- **Negative result:** Missing/repeated coverage or unexplained delay blocks.
- **Timing/limitation:** Before review; timings are machine-specific.

### Automated Evidence 2: One command prepares and resumes safely

- **Check:** Exercise preparation, repeat invocation, invalid/dirty/conflicting
  states, phase failure, missing authority, and confirmation disclosures.
- **Expected result:** Only the eligible mechanical step is proposed; every
  mutation requires immediate confirmation and state never grants authority.
- **Negative result:** Ambiguity or stale identity fails closed with diagnostics.
- **Timing/limitation:** Before review using disposable repositories.

### Automated Evidence 3: Contained publication changes one ref

- **Check:** In a fixture remote enable `push.followTags`, add another reachable
  tag and pre-push hook, publish the approved tag, and compare refs.
- **Expected result:** Only the approved tag changes; the hook does not run.
- **Negative result:** Any extra ref, hook, endpoint ambiguity, or force blocks.
- **Timing/limitation:** Before review; hosted permissions remain unproved.

### Human Acceptance 1: One-command preparation is usable

- **Observation:** Maintainer observes timing, concise success, actionable
  failure, resume behavior, and the next gate.
- **Expected result:** No command pasting and remaining cost is understandable.
- **Negative result:** Correct usability before publication consideration.
- **Timing:** After stable Change Review, before publication permission.

### Human Acceptance 2: Exact later publication is approved

- **Observation:** Owner reviews tag, commit/tree, endpoint, contained push,
  evidence, and immutable consequence, then approves or rejects it.
- **Expected result:** Only explicit approval permits publication confirmation.
- **Negative result:** Rejection or ambiguity leaves the remote unchanged.
- **Timing:** After stable review and Human Acceptance 1.

### Automated Evidence 4: Canonical verification succeeds

- **Check:** After approval, rerun the same command and verify the tag through a
  fresh full canonical clone, qualification, and supported setup behavior.
- **Expected result:** Canonical identity and behavior match the candidate.
- **Negative result:** Preserve any published immutable tag, report partial
  success, stop acceptance, and require a governed superseding release.
- **Timing/limitation:** After push; hosting remains an external dependency.

### Human Acceptance 3: Canonical release is satisfactory

- **Observation:** Owner judges the fresh canonical journey and final evidence.
- **Expected result:** Command, identity, behavior, and failure boundaries are
  satisfactory.
- **Negative result:** Do not complete; govern a superseding release.
- **Timing:** After Automated Evidence 4, before Change Complete.

## Governance and confirmation

- **Owner direction:** The owner reported unusual release-preparation latency,
  rejected manual command pasting, accepted the proposed
  `./osgk-release <explicit-tag>` design, and invoked Change Initiate.
- **Mode and relationship:** standalone change-driven correction; no active
  roadmap applies and the concurrent improvement-organization change is
  independent. Execution depends on acceptance and archive of
  `stabilize-release-architecture`, whose accepted spec becomes this delta's
  base.
- **Preserved meaning:** exact commit/tree trust, complete history and
  predecessor evidence, local candidate proof, independent review, separate
  exact publication authority, non-force tag-only push, fresh canonical-clone
  proof, final Human Acceptance, and immutable published tags.
- **Authorized sequence:** create and review this plan only. Implementation,
  candidate creation, publication, acceptance, completion, and deployment are
  not authorized by initiation.
