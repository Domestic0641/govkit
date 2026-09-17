## Why

The Pi compatibility contract currently makes the exact extension release
identity part of runtime compatibility. The project protocol's `plugin.tag` and
the extension's compiled `PLUGIN_TAG` are both kept equal to the newest
extension release, so every extension release looks like a new compatibility
boundary. When the installed extension and the Kit's pinned tag differ, the
runtime guard rejects a compatible project with `incompatible-osgk-protocol`,
and the read-only preflight recommends reinstalling the older pinned package.

The intended behavior is different: a compatible older extension should keep
working while the Kit recommends the newest supported extension. A version
difference should block only when it corresponds to a real Pi protocol
incompatibility. The reported failure shows the gap: the released extension is
`v1.12.0`, canonical development still names `v1.10.1`, and the runtime rejects
the project even though the Pi runtime contract is the same apart from an
additive supported model.

## What Changes

- Treat the existing Pi protocol `plugin.tag` and extension `PLUGIN_TAG` as the
  compatibility-generation floor instead of the current extension release. A
  compatible successor extension keeps the same generation value.
- Keep the existing `plugin.installSpec` as the currently recommended Pi
  extension release.
- Let the runtime keep its existing equality guard between the project
  protocol's compatibility tag and the extension's compiled compatibility tag,
  while changing what that tag means. Actual project/plugin incompatibility
  still fails closed.
- Change the read-only Pi compatibility preflight so it separates
  compatibility from recommendation:
  - extension absent: action required, recommend install;
  - extension below the compatibility floor: action required, recommend the
    current supported extension;
  - extension at or above the floor but older than the recommended release:
    ready, recommend upgrade, no package mutation;
  - extension equal to the recommended release: ready, no action;
  - extension newer than the Kit's known recommendation: indeterminate, with no
    inferred compatibility and no recommended downgrade;
  - malformed, unavailable, or ambiguous state: retain current fail-closed
    indeterminate behavior.
- Change release binding so changed Pi surfaces require the protocol and
  extension compatibility tags to agree and the recommended install
  specification to identify the candidate release. The compatibility tag no
  longer has to equal every release candidate.
- Keep Pi explicitly user-managed. OSGK never installs, upgrades, downgrades,
  removes, configures, credentials, authenticates, or trusts a user-scoped Pi
  package.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `openspec-runtime-integration`: redefine the Pi compatibility tag as the
  compatibility floor, keep `installSpec` as the recommendation, and make the
  preflight report compatibility and recommendation separately.
- `distribution-boundary`: state that a compatible older Pi extension may
  continue operating inside the one separately installed narrow plugin while a
  newer release is recommended and no user-global mutation occurs.
- `release-readiness`: bind changed Pi surfaces to matching compatibility
  identity plus the candidate-recommended extension instead of requiring every
  extension release to advance the compatibility tag.

## Impact

Expected implementation surfaces:

- `.openspec-kit/config/pi-isolated-review-protocol.json`
- `.openspec-kit/pi/package/extensions/index.ts`
- `.openspec-kit/bin/pi-compatibility-preflight.mjs`
- `scripts/osgk-release-bundle.mjs`
- the existing focused Pi and release tests (`tests/pi-isolated-review.test.mjs`,
  `tests/osgk-release-bundle.test.mjs`)
- directly affected canonical Pi guidance and Pi package documentation.

No Pi package, credential, trust, provider, or other user-global state is
changed automatically during planning or delivery. This change creates no new
compatibility field, registry, manifest, version catalog, negotiation
mechanism, remote lookup, lifecycle step, CLI action, or approval gate. The
active `deterministic-governance-action-packets` roadmap is unaffected, and the
advisory `make-release-preparation-self-contained` improvement is not adopted.

## Evidence and Acceptance Plan

### Automated Evidence 1: Compatibility classification separates readiness from recommendation

Focused cases in the existing Pi compatibility preflight test prove the whole
classification matrix: extension absent (`action-required` + `install`),
installed below the compatibility floor (`action-required` + `upgrade`),
installed at the floor but older than the recommendation (`ready` + `upgrade`
with the exact user-run command), installed equal to the recommendation
(`ready` + `none`), installed newer than the recommendation (`indeterminate`
with no downgrade), and malformed, ambiguous, duplicated, or unreadable package
state (`indeterminate`). The same cases prove the human-readable result
distinguishes an advisory upgrade from a required one: a compatible older
extension is reported as compatible/ready with an update available and is not
described as required, an extension below the floor may state that upgrade is
required, and an extension newer than the known recommendation prints no
downgrade instruction.

### Automated Evidence 2: The existing runtime guard accepts the compatible floor and rejects another generation

Using the existing Pi extension test harness, a compatibility-floor extension
validates a project protocol that keeps the same compatibility generation while
recommending a newer extension. A deliberately different compatibility
generation still fails closed. No new harness is created.

### Automated Evidence 3: Release binding separates compatibility identity from candidate identity

Using the existing release-bundle test, a candidate release that retains the
prior compatibility generation while its recommended install specification
names the candidate passes. A stale recommended install specification fails,
and a protocol/extension compatibility-generation mismatch fails with the
existing `pi-release-binding-mismatch` failure before bundle construction.

### Automated Evidence 4: Existing safety boundaries are unchanged

Focused existing tests demonstrate that the correction does not alter the
canonical package source, the `openai-codex` provider requirement, the
supported Stage 1 model and reasoning constraints, web-call bounds,
result-scoped reads, isolated-session containment, timeout and cancellation
cleanup, or the absence of user-global package mutation.

### Human Acceptance 1: A newer Kit no longer blocks a compatible installed extension

After independent review, with a currently installed supported Pi extension and
a newer Kit protocol in the same compatibility generation, one ordinary guarded
Pi capability (for example main-agent startup/progress guidance or web-tool
availability) must operate without failing merely because the Kit is newer.
Expected result: ordinary Pi use succeeds and any upgrade advice is advisory,
not blocking. If the required released-extension environment is unavailable,
the limitation is recorded rather than an artificial apparatus being built.

## Confirmed Outcome and Authority

The owner confirmed the outcome and the minimum-sufficient correction: reuse
the existing Pi compatibility tag as the compatibility floor, keep the existing
recommended install specification, distinguish compatible-but-old from
incompatible in the preflight, stop release binding from forcing compatibility
identity to equal every release candidate, and preserve actual incompatibility
failure plus every user-global non-mutation rule. The exact accepted
requirement owners are `Pi compatibility reports the exact user action`,
`Pi review support remains one separately installed narrow plugin`, and
`Releases bind changed Pi surfaces to the candidate tag`.

This is a standalone owner-directed change with no active roadmap relationship;
the owner's assignment explicitly excluded modifying or delaying the
`deterministic-governance-action-packets` roadmap. The archived Pi compatibility
and release-binding changes are historical evidence only. Planning grants no
implementation, release, tag, Pi package mutation, push, merge, acceptance, or
completion authority.

## Complete-plan Readiness Result

**Result: ready for Plan Review.** OpenSpec 1.8.0 reports the spec-driven
proposal, three full-path delta specifications, design, and delivery-only task
ledger present under the repository-local action context. One Documentation
Plan is recorded in the design artifact and this Evidence and Acceptance Plan is
recorded once in the proposal.

The delta operations reconcile against three accepted requirement owners:

- `openspec-runtime-integration` / `Pi compatibility reports the exact user
  action` (MODIFIED): every accepted scenario is preserved or explicitly
  reworked, and the compatible-older, below-floor, and newer-than-known cases
  are added.
- `distribution-boundary` / `Pi review support remains one separately installed
  narrow plugin` (MODIFIED): the canonical source and narrow plugin boundary are
  preserved, and the accepted absent/incompatible and compatible-plugin
  scenarios remain with added compatible-older and recommended cases.
- `release-readiness` / `Releases bind changed Pi surfaces to the candidate tag`
  (RENAMED to `changed Pi surfaces bind compatibility and recommended release
  consistently`, then MODIFIED): the accepted no-Pi-delta scenario is preserved,
  the stale-pin and agreement scenarios are reworked, and compatibility
  disagreement, stale recommendation, and breaking-generation scenarios are
  added.

Strict validation and the direct archive-applicability comparison are run before
the plan checkpoint. The CLI-tracked ledger is delivery-only: it excludes
independent review, finding disposition, Human Acceptance recording, completion,
archive, and roadmap transitions.
