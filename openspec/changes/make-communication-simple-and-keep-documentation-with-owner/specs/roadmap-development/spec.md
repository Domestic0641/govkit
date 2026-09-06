## ADDED Requirements

### Requirement: Roadmap authoring applies the canonical writing readiness check

Before handing a new or materially revised roadmap or roadmap-owned support result to Roadmap Review, Roadmap Develop Authoring SHALL apply Documentation's canonical in-context writing evaluation. It SHALL correct avoidable wording and organization problems while confirmed protected strategy remains unchanged and SHALL use the existing confirmation mechanism when a possible simplification could change protected strategy.

Roadmap Develop SHALL keep only this local trigger and consequence and SHALL link to the canonical writing method rather than copy it. This readiness gate SHALL NOT add a roadmap artifact, review stage, mandatory Fresh Reader, fixed response template, or pressure for exploratory work to converge prematurely.

#### Scenario: Roadmap result is ready for review handoff
- **WHEN** Roadmap Develop Authoring has a new or materially revised roadmap or support result ready to enter Roadmap Review
- **THEN** it applies and corrects the canonical in-context writing check before handoff

#### Scenario: Roadmap wording can improve without changing strategy
- **WHEN** the producer identifies avoidable difficulty that can be corrected without changing the objective, sequence, dependency, boundary, proof, or other protected strategy
- **THEN** it corrects the wording or organization directly before review

#### Scenario: Roadmap simplification may change strategy
- **WHEN** a proposed simplification may change protected roadmap meaning
- **THEN** Roadmap Develop routes it through the existing confirmation mechanism instead of silently editing strategy
