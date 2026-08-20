# Improvement proposal

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Require evidence before introducing a new configuration surface
- **Classification:** bug
- **Likely owner:** `Governance Kit`
- **Status:** `active`

## Observation and desired outcome

Planning can introduce a new flag, environment variable, profile, selector, or
entrypoint for convenience even when an accepted configuration contract already
expresses the required choice. This creates avoidable precedence, conflict,
compatibility, documentation, testing, and maintenance work.

The desired outcome is for planning and review to require evidence of an unmet
need before adding a configuration surface, and otherwise to reuse the existing
contract.

## Current understanding and evidence

An owner-reviewed downstream plan proposed a new envelope-path command option
even though the project already used one environment variable to select the
same persistent envelope. No requirement, failure observation, or current
consumer demonstrated a gap in the existing contract.

The duplicate option immediately required decisions and plan content for:

- precedence when both selectors were supplied;
- conflict detection and failure behavior;
- additional command documentation;
- additional test cases; and
- long-term compatibility for two equivalent interfaces.

Owner review identified the unnecessary intervention. The plan was corrected
to reuse the existing environment contract, removing the duplicate option and
its conflict behavior before implementation.

The current standards already require minimum sufficiency, inspection of the
existing system, and avoidance of configuration or extension points that
requirements do not need. They do not state an explicit evidence gate for a
new configuration surface or require its direct operational costs to be
enumerated. The observed planning defect therefore reinforces the standards
but exposes a review trigger that is easy to miss.

This evidence comes from one downstream planning incident. The source record
was reviewed by the project owner but remains in the consuming repository and
is not copied into this packet. The incident demonstrates the failure mode and
avoidable churn, but does not establish its frequency across other projects.

## Exploration, ideas, and options

- **Keep the current general standards unchanged:** avoids more governance
  text, but leaves the observed configuration-specific review gap implicit.
- **Add a broad ban on new configuration:** too restrictive; genuinely new
  behavior can require a new selector or compatibility path.
- **Add a proportional configuration-surface evidence gate:** require an
  existing-contract inventory, observed gap, reuse/composition assessment,
  and direct-cost review only when a plan proposes a new flag, environment
  variable, profile, selector, entrypoint, or equivalent configuration path.
- **Add mandatory tooling:** premature for a judgment-based design check and
  unsupported by evidence from one incident.

## Recommendation and likely value

Enhance the Governance Kit architecture/planning and review guidance with a
proportional rule:

1. Before proposing a new configuration surface, identify the existing
   contract that most closely expresses the choice.
2. Reuse or compose that contract unless evidence shows an unmet behavioral,
   security, compatibility, or operational need.
3. When a new surface is necessary, record the gap and assess precedence,
   conflicts, migration, compatibility, documentation, testing, and retirement
   obligations.
4. During Plan Review, compare the proposed surface with the simpler complete
   alternative of reusing the existing contract.

This should remain a concise conditional check rather than a mandatory new
artifact section. Likely value is less product surface, less plan churn, fewer
ambiguous configuration combinations, and more consistent application of the
existing minimum-sufficiency standard.

## Related proposals and roadmap fit

[Evidence-driven project exploration and learning](../../archive/2026-08-20-enhanced-project-exploration/improvement.md)
is complementary: it owns broader hypothesis development, testing, and
decision-quality evidence. This packet identifies one narrow, directly
observed architecture/review trigger and does not duplicate that broader
opportunity.

The proposal is Governance Kit-owned and has no selected roadmap relationship.
Capture does not adopt it into Governance Kit strategy or implementation.

## Optional supporting material

- Detailed evidence: inline above
- Extended research, brainstorming, rationale, architecture, or phasing: none
- Optional sanitized references:
  - [Change boundaries](../../../.openspec-kit/standards/change-boundaries.md)
  - [Architecture and design](../../../.openspec-kit/standards/architecture-and-design.md)

## Boundaries and limitations

- Do not prohibit new configuration that has an evidenced need.
- Do not require a new artifact or heavyweight ceremony for every existing
  option use.
- Do not encode project-specific environment-variable names, authentication
  details, private infrastructure, credentials, or operator identity in the
  reusable rule.
- This packet is advisory. It grants no Governance Kit edit, roadmap adoption,
  project change, implementation, publication, push, or external effect.
