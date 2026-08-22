## ADDED Requirements

### Requirement: Change Review verifies experiment conclusions by evidence layer
For delivered experiments, Change Review SHALL independently verify construct,
component, apparatus, execution, containment, terminal-state, and treatment
claims against the frozen plan and actual generation identity. It SHALL reject
aggregates from incomplete, invalid, or safety-failed generations as treatment
conclusions, verify that any already-produced aggregate is quarantined as
immutable inadmissible evidence, and preserve usable lower-layer evidence
without promoting it into a higher-layer or value conclusion.
When a successor relies on pre-authorized recovery, Change Review SHALL verify
that its failure class, repair, requalification, identity, cumulative limits,
and preserved invariants remained inside the reviewed envelope.

#### Scenario: Apparatus proof is presented as treatment evidence
- **WHEN** delivery proves component or production-path qualification but does not contain a valid complete scored generation
- **THEN** Change Review records the bounded qualification result and no treatment conclusion or outcome-value acceptance

#### Scenario: Successor does not have independent qualification
- **WHEN** a repaired or resumed attempt reuses a prior generation without the required new identity, review, and affected qualification
- **THEN** Change Review treats the successor result as invalid and blocks acceptance of its treatment conclusion

#### Scenario: Successor claims an envelope it exceeded
- **WHEN** a successor changed protected meaning, responded to a treatment result, exceeded a cumulative limit, or used an undeclared repair or failure class
- **THEN** Change Review records that the envelope granted no authority for the attempt and blocks its treatment conclusion and acceptance
