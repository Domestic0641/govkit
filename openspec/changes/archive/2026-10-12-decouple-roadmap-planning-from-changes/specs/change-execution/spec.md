## REMOVED Requirements

### Requirement: Execution records its unambiguous roadmap lifecycle consequence
**Reason**: Replaced by the self-governing change and separately published strategy contract; copied roadmap lifecycle state and mixed-branch strategy effects are retired.
**Migration**: Use the replacement requirements in this capability, retain genuine owner authority and prerequisite checks, and preserve historical records without treating old pointers as gates.

## ADDED Requirements

### Requirement: Execution and delivery handoff are roadmap-pointer independent
Change Execute SHALL qualify current owner authority, stable complete unchanged plan, actual task progress, real prerequisite evidence, overlap, Git placement and permitted effects from the owning change records. It SHALL NOT require recurring roadmap reads or roadmap status/command coherence, and SHALL perform no roadmap mutation at delivery. Completed delivery SHALL checkpoint its scoped implementation/evidence and hand off automatically to Change Review under unchanged review admission. Real dependencies, unstable plans, invalid OpenSpec state and missing effect authority SHALL retain their stops.

#### Scenario: Update then stable review resumes
- **WHEN** Update and Plan Review produced a stable corrected plan and applicable execution authority exists while the roadmap still points to Update
- **THEN** Execute resumes the qualified remaining change work without pointer repair

#### Scenario: Roadmap-origin delivery completes
- **WHEN** the qualified roadmap-origin change finishes delivery
- **THEN** Execute hands off the scoped delivery without a roadmap status or command edit

#### Scenario: Real execution gate fails
- **WHEN** the plan is unstable, schema state invalid or a real prerequisite or grant missing
- **THEN** Execute stops the affected effect regardless of any Ready or Active roadmap label
