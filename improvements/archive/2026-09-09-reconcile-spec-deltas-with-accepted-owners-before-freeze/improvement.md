# Reconcile specification deltas with accepted owners before freeze

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Reconcile specification deltas with accepted owners before freeze
- **Classification:** bug
- **Likely owner:** Governance Kit
- **Status:** `active`

## Observation and desired outcome

Recent governed plans have selected `ADDED`, `MODIFIED`, or retirement shapes
that did not match the proposed behavior's relationship to accepted requirement
owners. Strict OpenSpec validation can pass these deltas because it checks
structure, not semantic archive applicability. Plan Review then performs the
direct comparison and corrects duplicate, contradictory, or incomplete
operation shapes.

The desired outcome is for Change Initiate to perform the minimum direct
accepted-counterpart comparison needed to choose each delta operation before
freezing a first plan, while Plan Review retains its independent full archive-
applicability check.

## Current understanding and evidence

At Item 5B checkpoint `8573f379cd8980e9cced2c1440becf5c48481219`,
four requirements were proposed as `ADDED` for Change Initiation, Plan Review,
Change Execute, and Change Review. The plan itself stated that accepted
specifications already contained the broad Item 5 responsibilities. Direct
accepted-spec inspection confirms existing owners for objective/plan minimum
sufficiency and for rejecting unjustified lasting complexity. The unresolved
question was what genuinely new observable contract remained for each owner,
not whether four lifecycle responsibilities existed.

Earlier OSGK review records show the same semantic family in
`strengthen-experiment-evidence-qualification` and
`bind-pi-extension-upgrades-to-releases`: direct comparison changed proposed
additions into complete modifications while preserving accepted scenarios.
The supplied handoff adds a Dagster inverse case where genuinely new behavior
was initially placed under `MODIFIED` and retirement needed explicit treatment.

At the Item 5B checkpoint, Change Initiate classified specification impact at
the higher `skip_specs`/behavior-change level and supplied that classification
to Plan Review. Its local procedure did not explicitly invoke Operations'
complete archive-applicability protocol before the first-plan checkpoint, even
though that canonical protocol applies when a governed workflow plans changed
deltas. Plan Review did explicitly invoke it. [Detailed evidence](evidence.md)
records the comparison and limitations.

## Exploration, ideas, and options

Automatically converting every overlap into `MODIFIED` would be wrong. An
accepted requirement may already fully own the intended behavior, in which
case no behavioral delta is necessary. Genuine new behavior remains `ADDED`,
extensions use a complete `MODIFIED` block, and intentional retirement uses an
operation supported by the installed OpenSpec version.

A semantic-diff service, embeddings, registry, score, second specification
language, or parallel archive engine would exceed the evidence. Direct bounded
comparison already works when applied.

The smallest credible direction is a thin Change Initiate invocation of
Operations' canonical archive-applicability method at the decision point. For
each planned requirement, identify the accepted owner, compare complete
accepted scenarios when modifying it, and state what archive would do. Perform
this before freeze; retain Plan Review's independent repetition and Change
Update's reassessment after correction.

## Recommendation and likely value

Plan one bounded producer-side correction that makes accepted-owner and
archive-effect reconciliation explicit before first-plan freeze. Add focused
representative cases for genuine addition, genuine modification, retirement,
and no specification change. Preserve at least one later natural Change
Initiate observation where Plan Review does not need to correct these operation
classes.

This should reduce redundant accepted requirements and correction loops without
moving semantic review out of Plan Review or introducing a machine semantic
classifier.

## Related proposals and roadmap fit

No active improvement packet at canonical default-branch tip `c319451…` owns
producer-side delta-operation selection or accepted-owner reconciliation.
`enforce-preapproval-simplicity-challenge` owns minimum sufficiency;
`decompose-composite-delivery-tasks` owns task quality and lifecycle leakage;
and the required-plan-section regression packet owns canonical planning
objects. Keeping this packet separate preserves those canonical boundaries.

The active `deterministic-governance-action-packets` roadmap is relevant
because Item 5B exposed the defect, but the packet creates no roadmap item or
change scope. Roadmap Develop should decide any strategic relationship.

## Optional supporting material

- Detailed evidence: [evidence.md](evidence.md)
- Extended research, brainstorming, rationale, architecture, or phasing: none
- Optional sanitized references: none

## Boundaries and limitations

The evidence establishes recurring operation-shape corrections, not their rate
across all plans or agents. The Item 5B commit records the four `ADDED` blocks
but not whether accepted counterparts were inspected before they were written.
Do not infer private reasoning.

Do not create a semantic-diff service, embedding classifier, requirement
registry, score, parallel archive engine, second specification language, new
lifecycle stage, or automatic `ADDED`-to-`MODIFIED` conversion. This packet
grants no roadmap, change, implementation, Plan Review disposition, acceptance,
archive, release, publication, or deployment authority.
