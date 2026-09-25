## Why

Every release that changes the OSGK Pi extension currently requires a manual
edit of the protocol's recommended install specification, and otherwise stops
candidate construction with `pi-release-binding-mismatch`. The source checkout
cannot know the future release tag, so the operator has to pre-bind a value
that is really release metadata. The latest release needed exactly that manual
commit (`55380a86`).

## What Changes

- Candidate construction still checks that the project protocol and the
  extension agree on the compatibility generation, but it no longer requires
  the source checkout to predict the release tag in its recommended install
  specification.
- When Pi-owned surfaces changed, prepare the candidate release as the bundled
  protocol's recommended Pi install specification during bundle construction,
  and keep the bundle and its manifest consistent with that prepared file.
- Preserve the existing recommendation unchanged when no Pi-owned surface
  changed.
- Keep the runtime compatibility guard, the compatibility-generation
  semantics, and the compatibility preflight exactly as they are.
- Update the release guidance so it describes the automatic recommendation and
  no longer asks the operator to pre-bind the source.

Out of scope: removing the runtime compatibility guard, source isolation or
DEV channels (the declined `make-release-preparation-self-contained` packet
stays active and unchanged), installer changes, publication authority, and any
extension behavior.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `release-readiness`: the requirement "changed Pi surfaces bind compatibility
  and recommended release consistently" changes: the release workflow prepares
  the candidate's recommended install specification in the bundle, a stale
  source recommendation no longer fails candidate construction, and only a
  compatibility-generation disagreement still stops construction.

## Impact

- `scripts/osgk-release-bundle.mjs` — binding validation and bundle staging.
- `tests/osgk-release-bundle.test.mjs` — focused release evidence.
- `docs/release-readiness.md` — release guidance.
- `openspec/specs/release-readiness/spec.md` — one modified requirement.
- No runtime extension, protocol schema, compatibility-generation, installer,
  or publication change.

## Evidence and Acceptance Plan

### Automated Evidence 1: Extension changes build with the candidate recommendation

With Pi-owned surfaces changed and the source checkout still recommending the
predecessor release, candidate construction succeeds. The bundled protocol's
recommended install specification names the candidate, and the bundle manifest
records the prepared file with a matching hash.

### Automated Evidence 2: Compatibility-generation disagreement still fails

When the project protocol and the extension identify different compatibility
generations, candidate construction still fails with
`pi-release-binding-mismatch` before bundle construction or publication.

### Automated Evidence 3: Releases without a Pi change preserve the recommendation

When no Pi-owned package surface changed from the predecessor, the bundled
protocol keeps the existing recommended extension release.

### Human Acceptance 1: The automatic recommendation is accepted from bundle-level evidence

**Decision requested:** The owner accepts the delivered behavior from the
corrected bundle-level evidence: a release candidate built with a changed
Pi-owned surface and a stale source recommendation produces a bundle whose
protocol recommends the candidate and whose manifest hash matches the prepared
protocol.

**Deferred real-use observation:** A production release cannot exercise this
before the change is integrated and a later release changes the Pi extension
again. That observation is recorded as future evidence rather than a completion
blocker. No artificial apparatus or publication is created.

## Confirmed Outcome and Authority

The owner confirmed Option 1 after reviewing the two version-binding behaviors:
keep the runtime compatibility guard and the compatibility-generation
semantics, and make the release recommendation automatic so extension changes
never require a manual source binding. The owner explicitly declined the
`make-release-preparation-self-contained` packet, which stays active and
unchanged.

This is a standalone owner-directed change with no active roadmap relationship.
Planning grants no implementation, release, publication, push, acceptance, or
completion authority.

## Complete-plan Readiness Result

**Result: ready for Plan Review.** OpenSpec 1.8.0 reports the spec-driven
proposal, one full-path delta specification, design, and delivery-only task
ledger present under the repository-local action context. One Documentation
Plan is recorded in the design artifact and this Evidence and Acceptance Plan is
recorded once in the proposal.

The delta operation reconciles against one accepted requirement owner:

- `release-readiness` / `changed Pi surfaces bind compatibility and recommended
  release consistently` (MODIFIED): all six accepted scenarios are retained by
  name, with reworked outcome text for the automatic candidate recommendation;
  the compatibility-generation disagreement scenario is unchanged; and strict
  validation passes with OpenSpec 1.8.0.

The task ledger contains four delivery-only groups: release-builder
preparation, focused evidence, release guidance, and validation. It contains no
review, Human Acceptance, completion, archive, or roadmap-transition work. All
required sections are in their canonical artifacts and the evidence labels are
sequential (`Automated Evidence 1`–`3`, `Human Acceptance 1`).
