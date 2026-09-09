# Prevent first-plan delta-reconciliation false passes

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Prevent first-plan delta-reconciliation false passes
- **Classification:** bug
- **Likely owner:** Governance Kit
- **Status:** `active`

## Observation and desired outcome

Change Initiate can declare a first plan's specification deltas reconciled even
when the plan changes behavior owned by an accepted requirement that is absent
from the delta set. Checks that begin with the deltas already present can prove
that each listed delta is coherent without detecting a missing affected owner.

This affects owners and reviewers because independent Plan Review must then
repair a preventable specification omission instead of concentrating on
consequential choices. Before a first plan is frozen, its material planned
effects should be reconciled in both directions: every listed delta must match
its accepted owner and scenarios, and every affected accepted owner must have
the intended delta operation or an explicit no-change conclusion.

## Current understanding and evidence

Roadmap Item 5C, `make-first-plans-review-ready`, delivered producer and
Preflight instructions for required planning objects, delta reconciliation,
and delivery-only task ledgers. Its focused cases and independent Change Review
passed before the behavior was tried on a later substantive first plan.

That later Item 7 plan reproduced a false pass:

- The initiation session reported all four planning artifacts complete, seven
  capability deltas, and a delivery-only ledger before independent review.
- Published checkpoint `7a06d600bf7ba6b5d8f7ddb4b5e0f944eb65e8e8`
  contained seven delta capabilities and changed the checkpoint behavior owned
  by the accepted `governed-review` specification, but contained no
  `specs/governed-review/spec.md` delta.
- Independent Plan Review found that omission and showed that the accepted and
  proposed checkpoint rules would otherwise remain contradictory.
- Approved correction checkpoint
  `b87a34541b18e3499b4827e97dd6d202e86149ba` added the missing
  `governed-review` delta and reconciled the other planning artifacts.
- Later Change Review found an additional scenario-reconciliation defect in a
  carried Plan Review modification: overlapping scenarios prescribed
  incompatible Stage 1 behavior.

The same observed run successfully preserved required-section placement and a
delivery-only task ledger. It therefore narrows the defect to accepted-owner
and scenario reconciliation rather than contradicting every Item 5C control.
The Item 5C Human Acceptance record truthfully waives both decisions and marks
the complete delta-reconciliation result contradicted.

[Detailed evidence](evidence.md) preserves the Git and sanitized session trace,
comparison steps, provenance, and limitations.

## Exploration, ideas, and options

Leaving the current rule unchanged and relying on independent Plan Review is
the smallest alternative. It preserves safety because review caught this
instance, but it does not achieve the producer-boundary outcome: the reviewer
still has to discover an affected owner omitted before freeze.

Adding an automatic semantic classifier would promise more certainty than the
available evidence supports and would add a new system for interpreting plan
meaning. Requiring another checklist artifact or lifecycle stage would add
ceremony without making the semantic comparison reliable.

The smallest complete correction is to strengthen the existing reconciliation
direction and make its result observable in existing planning records. Start
from the plan's material behavioral effects and relevant accepted requirements,
then reconcile that inventory with the schema-reported delta set. Preserve a
concise mapping from each affected accepted owner to its delta operation and
file, or to a reasoned no-change conclusion. Keep the mapping in an existing
proposal, design, or review surface rather than creating another artifact.

## Recommendation and likely value

Correct the canonical complete-plan rule and its thin Change Initiate and Plan
Review invocations so they require both checks before first-plan freeze:

1. Every schema-reported delta operation reconciles with its accepted owner,
   complete scenario set, and intended archive effect.
2. Every material planned behavior is checked against relevant accepted
   requirements so an affected owner cannot disappear merely because no delta
   file names it.

Require the producer to preserve the resulting affected-owner reconciliation
concisely in an existing plan surface. Require Plan Review Preflight to inspect
that actual result before substantive review or isolated dispatch. Add a
focused regression based on Item 7: all listed deltas are individually valid,
but one behaviorally affected accepted owner is absent, so the producer gate
must fail. Retain conforming addition, modification, retirement, rename, and
no-delta cases.

This should make the existing Item 5C outcome more reliable and let independent
review spend less effort on preventable delta omissions. It cannot guarantee
unprompted agent compliance or automate semantic judgment.

## Related proposals and roadmap fit

The active `allow-new-files-in-completed-glob-artifacts` packet addresses a
later consequence in the same incident. After Plan Review found the missing
delta, OpenSpec's generated Update workflow would not create its new file under
the completed `specs/**/*.md` artifact without a waiver. That correction-route
dead zone did not cause the original omission, and enabling qualified late file
creation would not prevent another first-plan false pass. The two packets are
related but separate.

The active `prevent-thin-consumer-false-passes` packet concerns documentation
consumers that copied their canonical owner while link-based tests still
passed. It reinforces the general risk of evidence proving only a weaker proxy,
but it has a different subject, desired behavior, and correction surface.

The archived
[`reconcile-spec-deltas-with-accepted-owners-before-freeze`](../../archive/2026-09-09-reconcile-spec-deltas-with-accepted-owners-before-freeze/improvement.md)
packet supplied the original advisory basis for Item 5C. This packet does not
duplicate that planning recommendation; it records that the delivered control
still allowed the targeted false pass during its first qualifying real use.

Item 5C is the direct roadmap relationship and the source of the contradicted
acceptance evidence. This packet does not change Item 5C, reopen its plan, or
adopt itself into the roadmap. Any roadmap correction or follow-up change
requires its owning workflow and separate authority.

## Optional supporting material

- Detailed evidence: [evidence.md](evidence.md)
- Extended research, brainstorming, rationale, architecture, or phasing: none
- Optional sanitized references: none

## Boundaries and limitations

- Do not add a semantic classifier, parser, registry, checklist artifact,
  lifecycle stage, service, or general specification dependency graph.
- Do not require deltas for behavior already covered without change by an
  accepted requirement; preserve a reasoned no-change result.
- Do not treat strict validation, a complete listed-delta inventory, or passing
  fixture cases as proof that no affected accepted owner was omitted.
- Do not merge this outcome with the completed-glob Update limitation or imply
  that one correction eliminates the other.
- One observed first-plan failure does not establish a general failure rate or
  universal agent behavior.
- This packet grants no roadmap, OpenSpec change, implementation, acceptance,
  completion, publication, release, or deployment authority.
