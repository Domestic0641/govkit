# Force compatible OpenSpec workflow generation

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Force compatible OpenSpec workflow generation
- **Classification:** bug
- **Likely owner:** Governance Kit
- **Status:** active

## Observation and desired outcome

An OSGK installation can complete while required repository-local OpenSpec
workflows are missing. OpenSpec's custom-profile generation can use the user's
global workflow selection instead of the workflow set required by OSGK. If
that global selection omits a required workflow such as `update`, the generated
repository integration omits `openspec-update-change` and a later governed
Change Update cannot proceed.

Installation and upgrade should produce the complete OSGK-compatible workflow
set regardless of a pre-existing user-global OpenSpec selection. They should
also fail before claiming success if required generated workflows are absent.

## Current understanding and evidence

- OSGK pins OpenSpec 1.8.0 and defines its required custom workflow selection in
  `.openspec-kit/config/openspec-generation/openspec/config.json`.
- OSGK's installation plan expects generated skills for `propose`, `update`, and
  the other selected upstream workflows.
- In an installed project, the installation record expected
  `openspec-update-change`, but the skill was absent. The user's global custom
  workflow configuration omitted `update` and `propose` at the time the
  incomplete repository integration was generated.
- OpenSpec 1.8.0 contained the missing `update` workflow template. Regenerating
  after making the custom workflow selection compatible produced the missing
  repository-local skill, showing that this was selection drift rather than a
  missing upstream template.
- The installation's generated-shape contract described the complete expected
  set, but the incomplete generated result remained usable long enough for a
  governed workflow to encounter the missing skill. The protection therefore
  did not prevent or clearly surface the bad installed state.

The observation is based on one Windows installation and direct inspection of
OSGK's installed configuration, generated-skill contract, and OpenSpec 1.8.0
workflow templates. The exact behavior of OpenSpec's configuration resolution
should be confirmed in focused installer tests before implementation.

## Exploration, ideas, and options

The preferred approach is to make OSGK workflow generation independent of the
user-global OpenSpec configuration. Installation and upgrade should invoke
OpenSpec with an isolated configuration context populated from OSGK's pinned
repository-local generation configuration. This preserves the user's settings
for other repositories and makes generation deterministic.

If OpenSpec 1.8.0 cannot consume an isolated configuration context, the fallback
is to validate the user-global workflow selection before generation and
reconcile it safely. That route should back up the previous value, report the
machine-wide effect, generate and validate the required skills, and avoid
silently discarding unrelated supported user choices. A temporary mutation
should be restored when reliable restoration still permits deterministic
repository output.

Merely documenting the required global setting is insufficient: installation
would remain dependent on hidden machine state. Merely checking after
generation is also incomplete if the installer cannot recover or give a clear,
actionable failure before reporting success.

## Recommendation and likely value

Make the installer and upgrader force deterministic, OSGK-compatible OpenSpec
workflow generation from the pinned workflow set. Prefer an isolated local
configuration over permanent global mutation. Validate the resulting generated
shape against the installation contract and fail closed when any required skill
is absent.

Add focused coverage for at least these conditions:

1. the global custom selection omits one or more OSGK-required workflows;
2. the global selection contains additional supported workflows;
3. generation succeeds with the complete required repository-local set;
4. generation or validation failure leaves global configuration recoverable
   and does not claim a successful installation; and
5. installation and upgrade follow the same compatibility rule.

This should prevent machine-global preference drift from disabling governed
project workflows, reduce manual repair, and make installation results
reproducible across repositories and user accounts.

## Related proposals and roadmap fit

No duplicate active Governance Kit proposal or matching open draft pull request
was found. No active roadmap relationship was identified. This packet is a
standalone advisory defect report and does not promote itself into delivery
scope.

## Optional supporting material

- Detailed evidence: inline above
- Extended research, brainstorming, rationale, architecture, or phasing: none
- Optional sanitized references: none

## Boundaries and limitations

This packet does not prescribe a permanent mutation of user-global OpenSpec
configuration. It does not require support for unpinned OpenSpec versions or
change which workflows OSGK supports. It does not repair an installation,
modify global settings, authorize implementation, start an OpenSpec change, or
authorize release or deployment.

Machine-specific paths, user identifiers, telemetry identifiers, and unrelated
project details are intentionally omitted.
