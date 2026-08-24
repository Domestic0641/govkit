## ADDED Requirements

### Requirement: Change initiation checks owner readability before handoff

Before handing a complete first plan to Plan Review, Change Initiate SHALL
apply the shared planning-artifact readability contract to the proposal,
design, tasks, specifications, and directly related planning records. It SHALL
correct wording and organization within confirmed meaning, and SHALL return any
possible meaning change through the existing confirmation route.

Change Initiate SHALL NOT create a competing writing method, require a fixed
artifact shape, or treat successful formatting and strict validation as proof
that the plan is understandable.

#### Scenario: Complete plan is formally valid but opaque
- **WHEN** a first plan passes schema and formatting checks but its practical result, owner decisions, or important boundaries remain hidden by unexplained abstraction
- **THEN** Change Initiate corrects the affected planning artifacts before Plan Review handoff or stops through the existing meaning-confirmation route when correction could change protected meaning

#### Scenario: Plan already explains necessary technical detail
- **WHEN** a complete plan connects its technical detail to the practical outcome, defines necessary terms, uses examples where materially useful, and keeps owner decisions visible
- **THEN** Change Initiate hands it to Plan Review without expanding or simplifying it ceremonially
