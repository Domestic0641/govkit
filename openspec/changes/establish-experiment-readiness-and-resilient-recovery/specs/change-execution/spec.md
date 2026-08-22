## ADDED Requirements

### Requirement: Change Execute preserves qualified experiment identity and terminal integrity
When executing a planned experiment, Change Execute SHALL complete required
qualification before scored dispatch, seal the qualified apparatus and protocol,
record assignment before dispatch, preserve privacy-safe causal diagnostics,
and enforce the planned exclusive terminal and summary rules. It SHALL stop at
the applicable terminal state and SHALL NOT repair or reinterpret a scored
generation in place.

#### Scenario: Qualification fails before scoring
- **WHEN** a required component, exact-path, containment, diagnostic, or state check fails before scored dispatch
- **THEN** Change Execute records the attributable pre-score stop and performs no scored observation under that apparatus identity

#### Scenario: Scored generation becomes invalid
- **WHEN** a defect or incomplete execution invalidates a generation after scored dispatch begins
- **THEN** Change Execute preserves the invalid generation and bounded lower-layer evidence, admits or exposes no treatment aggregate as a conclusion, quarantines any already-produced premature aggregate as immutable inadmissible evidence, and permits another attempt only through the unchanged conditions of a recorded recovery envelope or separately authorized successor planning

#### Scenario: Technical successor is already authorized
- **WHEN** the failure class, repair, requalification, protected invariants, and cumulative limits satisfy a reviewed finite recovery envelope
- **THEN** Change Execute records the predecessor and new identities, applies the declared repair and affected requalification, and may run that successor without seeking another approval

#### Scenario: Successor exceeds its envelope
- **WHEN** a proposed successor exceeds a declared limit or changes protected experiment meaning, permissions, privacy, containment, material risk, or scoring interpretation
- **THEN** Change Execute stops before repair or dispatch and returns the exact change for a new owner decision and planning review
