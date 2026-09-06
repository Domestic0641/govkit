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

### Requirement: Roadmap Review assesses documentation decisions and actual roadmap artifacts

When documentation is material to the roadmap target, Roadmap Develop Review
SHALL apply the shared target-sensitive documentation-review method. It SHALL
assess whether roadmap-developed reasoning belongs in `roadmap.md` or
roadmap-owned support, whether optional support is needed, whether externally
owned material is linked instead of copied, and whether ownership, navigation,
references, review history, and the smallest useful durable strategy surface
are coherent.

It SHALL separately inspect the actual `roadmap.md`, new or materially revised
roadmap-owned support, directly affected roadmap-local references and
navigation, and other actual artifacts in the frozen target. It SHALL apply
Planning's owner-readable contract to protected roadmap meaning and applicable
Documentation requirements to the durable artifacts. A material documentation
or readability defect SHALL route to Authoring through the existing Roadmap
Review correction route. Style preference alone and necessary terminology
that is understandable in context SHALL NOT be findings.

#### Scenario: Roadmap support copies an external owner
- **WHEN** material roadmap-developed reasoning is copied into roadmap or support surfaces despite a complete canonical owner elsewhere
- **THEN** Roadmap Review records a material relationship defect and routes correction to Authoring

#### Scenario: Correct strategy is not owner-readable
- **WHEN** a roadmap contains the correct strategy but presents internal machinery before the practical objective and sequence so the owner cannot readily understand it
- **THEN** Roadmap Review applies Planning's owner-readable contract and routes the material correction to Authoring
