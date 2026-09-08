## ADDED Requirements

### Requirement: Change Initiation rewrites protected meaning and completed plan writing
After developing the proposed protected-meaning explanation and immediately
before the existing owner confirmation, Change Initiation SHALL invoke the
same-context rewrite over that decision-bearing preview. It SHALL then present
the rewritten explanation with the existing authorization summary and obtain
the normal single confirmation. Rewrite completion SHALL NOT authorize the
write or add another confirmation.

After authoring substantial planning artifacts, Change Initiation SHALL invoke
the operation over every materially new or revised writing target before
freezing the plan for Plan Review. A possible meaning change SHALL return to
the existing protected-planning confirmation route.

#### Scenario: Protected meaning is ready for confirmation
- **WHEN** initiation has prepared the decision-bearing preview and authorization summary
- **THEN** it rewrites the preview, flags unresolved meaning, and uses the existing single confirmation route

#### Scenario: Complete plan is ready to freeze
- **WHEN** the schema-reported planning artifacts are complete but contain materially new or revised writing
- **THEN** initiation rewrites and reconciles those targets before the plan is frozen for automatic Plan Review
