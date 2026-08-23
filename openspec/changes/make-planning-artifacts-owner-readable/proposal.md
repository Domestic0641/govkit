## Why

A complete Governance Kit plan passed formal checks but its owner still could
not understand it without a separate translation. Existing writing guidance
checks accuracy and editorial quality, but it does not make owner comprehension
an explicit result of change planning and Plan Review.

## What Changes

- Require substantial planning artifacts to explain the practical problem and
  intended result before internal machinery.
- Require unavoidable specialist terms to be defined before use and require a
  concrete example when abstraction would otherwise hide important meaning.
- Keep detailed safeguards with one canonical owner instead of repeating them
  across planning artifacts.
- Make Change Initiate check that a plan distinguishes owner decisions from
  implementation detail before handing it to Plan Review.
- Make Plan Review identify observable owner-comprehension failures without
  using readability scores, banned-word lists, or a mandatory isolated reader.
- Add focused examples and tests for an opaque plan and an understandable
  technical plan.

This change does not create a writing-review phase, universal vocabulary,
automatic prose rewriting, or a requirement to remove necessary technical
language. It does not modify generated OpenSpec integration.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `documentation-management`: Add a planning-artifact writing contract that
  makes protected plan meaning understandable to its intended owner.
- `change-initiation`: Require the completed first plan to pass the
  owner-readability contract before Plan Review handoff.
- `plan-review`: Require review to challenge observable owner-comprehension
  failures and route warranted corrections through Change Update.

## Impact

Implementation is expected to update the shared documentation standard and
make thin changes to the Change Initiate and Plan Review skills. Focused tests
will protect the canonical rule, thin-consumer boundary, positive and negative
examples, and the absence of brittle scoring or vocabulary controls.

This is a standalone, change-driven outcome. The active evidence-driven
experimentation roadmap does not own writing quality and will not change. To
avoid overlapping edits to Change Initiate and Plan Review, execution of this
change must wait until
`establish-experiment-readiness-and-resilient-recovery` is complete.

The owner confirmed this protected planning meaning and sequence on 2026-08-23.
That confirmation authorizes planning and adoption only. It does not authorize
implementation, execution, acceptance, completion, publication, or external
effects.

This change adopts the preserved
[owner-readability improvement packet](../../../improvements/archive/2026-08-23-make-planning-artifacts-owner-readable/improvement.md)
as advisory evidence. This plan, not the packet, is canonical for the detailed
requirements, design, tasks, and proof.

## Evidence and Acceptance Plan

### Automated Evidence 1: The shared rule is concrete and proportionate

- **Check:** Inspect the documentation standard, lifecycle consumers, and
  focused fixtures and tests.
- **Expected result:** One canonical rule requires practical framing,
  definitions, useful examples, owner-decision visibility, and non-repetitive
  safeguards when they materially help comprehension. It does not impose a
  universal template, vocabulary, score, or isolated review.

### Automated Evidence 2: Lifecycle consumers remain thin

- **Check:** Exercise Change Initiate and Plan Review against an opaque fixture,
  an understandable technical fixture, and a minor edit where the full check is
  unnecessary.
- **Expected result:** Initiation corrects or blocks the opaque plan before
  handoff; Plan Review reports observable comprehension failures and routes
  corrections normally; acceptable technical language and proportional minor
  work are not rejected.

### Automated Evidence 3: Existing governance remains coherent

- **Check:** Run focused documentation, planning, review, distribution,
  OpenSpec, formatting, and full-project tests.
- **Expected result:** Existing confirmation, editorial review, Fresh Reader,
  canonical ownership, lifecycle authority, and generated-integration
  boundaries remain intact.

### Human Acceptance 1: The resulting rule is itself understandable

- **Observation or decision:** After delivery review, the owner reads the
  changed guidance and representative before-and-after example.
- **Expected result:** The owner can explain what authors must do, what Plan
  Review checks, when an example is useful, and what the rule deliberately does
  not require. Uncertainty or a negative judgment remains pending and requires
  correction before acceptance.
- **Timing:** After Automated Evidence 1–3 pass and before acceptance or
  completion.
