## ADDED Requirements

### Requirement: Roadmap development invokes same-context rewrite
Roadmap Develop SHALL invoke the shared same-context rewrite over its proposed
protected-meaning explanation immediately before the existing owner
confirmation and over materially new or revised roadmap writing before Review.
It SHALL retain only its local targets, timing, strategy-change consequence,
and canonical reference rather than copying the complete operation.

#### Scenario: Roadmap correction is ready for confirmation
- **WHEN** Roadmap Develop has prepared a consequential strategy explanation
- **THEN** it rewrites that explanation before the existing confirmation without adding a gate

#### Scenario: Rewrite may change strategy
- **WHEN** simplification exposes uncertainty about an objective, sequence, dependency, boundary, or proof
- **THEN** Roadmap Develop resolves it through the existing planning route rather than guessing
